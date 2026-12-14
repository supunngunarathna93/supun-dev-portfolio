import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// ── Master Signature Vector Paths (public/signature.svg) ──
const PATH_1 = "M 464.95,231.18 C 464.18 229.76, 463.03 228.26, 459.85 227.41 C 456.67 226.56, 454.19 226.64, 449.03 226.93 C 443.87 227.21, 440.36 227.35, 434.04 228.84 C 427.71 230.33, 423.77 231.65, 417.41 234.38 C 411.05 237.12, 407.43 238.83, 402.24 242.52 C 397.06 246.22, 394.31 248.35, 391.48 252.85 C 388.66 257.34, 387.65 260.16, 388.10 264.99 C 388.54 269.81, 389.98 272.42, 393.71 276.97 C 397.44 281.51, 400.44 283.49, 406.73 287.70 C 413.01 291.92, 417.21 293.88, 425.13 298.06 C 433.04 302.23, 437.92 304.33, 446.29 308.60 C 454.67 312.87, 459.34 315.02, 467.01 319.40 C 474.69 323.78, 478.63 326.08, 484.66 330.50 C 490.69 334.92, 493.51 337.28, 497.17 341.49 C 500.82 345.70, 501.94 347.74, 502.93 351.55 C 503.92 355.35, 503.79 356.86, 502.10 360.51 C 500.40 364.17, 498.89 366.05, 494.45 369.82 C 490.02 373.59, 486.77 375.67, 479.91 379.34 C 473.05 383.01, 468.58 385.00, 460.16 388.17 C 451.75 391.34, 446.65 392.87, 437.83 395.21 C 429.02 397.55, 424.12 398.57, 416.09 399.87 C 408.06 401.17, 403.92 401.57, 397.67 401.69 C 391.42 401.81, 388.46 401.22, 384.84 400.46 C 381.23 399.70, 380.37 399.14, 379.61 397.89 C 378.84 396.64, 379.16 396.54, 381.03 394.21 C 382.90 391.88, 384.42 389.76, 388.94 386.24 C 393.46 382.71, 396.83 380.37, 403.64 376.60 C 410.45 372.83, 414.86 370.77, 422.98 367.37 C 431.11 363.96, 435.90 362.32, 444.25 359.56 C 452.61 356.81, 457.05 355.62, 464.76 353.57 C 472.47 351.53, 476.26 350.76, 482.79 349.35 C 489.33 347.94, 492.34 347.41, 497.45 346.52 C 502.56 345.63, 504.68 345.33, 508.34 344.91 C 511.99 344.48, 513.43 344.57, 515.73 344.40 C 518.03 344.23, 518.63 343.70, 519.82 344.06 C 521.02 344.42, 520.81 344.76, 521.69 346.20 C 522.58 347.64, 522.66 349.09, 524.24 351.26 C 525.82 353.43, 527.08 354.77, 529.59 357.05 C 532.10 359.34, 533.64 360.71, 536.80 362.67 C 539.96 364.63, 541.81 365.71, 545.40 366.84 C 548.99 367.97, 551.07 368.29, 554.75 368.33 C 558.43 368.36, 560.39 368.07, 563.79 367.01 C 567.19 365.94, 568.89 364.97, 571.74 363.00 C 574.60 361.03, 576.08 359.62, 578.07 357.17 C 580.05 354.73, 580.82 352.88, 581.65 350.77 C 582.49 348.67, 582.17 347.46, 582.24 346.64 C 582.32 345.83, 581.76 345.92, 582.04 346.69 C 582.33 347.46, 582.17 348.63, 583.66 350.49 C 585.14 352.35, 586.72 353.50, 589.49 355.99 C 592.26 358.48, 594.16 360.17, 597.50 362.93 C 600.84 365.69, 602.68 367.25, 606.18 369.79 C 609.68 372.34, 611.57 373.64, 615.02 375.67 C 618.48 377.70, 620.14 378.94, 623.46 379.96 C 626.77 380.98, 628.87 381.37, 631.59 380.78 C 634.31 380.18, 636.21 378.40, 637.04 376.98 C 637.87 375.56, 636.94 374.28, 635.73 373.65 C 634.52 373.03, 633.00 374.07, 631.00 373.87 C 629.01 373.68, 628.30 373.52, 625.77 372.68 C 623.24 371.85, 621.48 371.35, 618.35 369.70 C 615.23 368.06, 613.33 366.89, 610.13 364.46 C 606.93 362.04, 605.24 360.49, 602.35 357.59 C 599.45 354.69, 598.06 352.75, 595.64 349.95 C 593.23 347.15, 592.55 345.35, 590.28 343.60 C 588.00 341.84, 586.65 341.49, 584.27 341.18 C 581.89 340.88, 580.44 341.07, 578.37 342.07 C 576.30 343.07, 575.45 344.30, 573.92 346.19 C 572.39 348.08, 572.15 349.51, 570.71 351.52 C 569.27 353.52, 568.60 354.66, 566.71 356.22 C 564.82 357.79, 563.64 358.49, 561.26 359.33 C 558.88 360.17, 557.47 360.43, 554.80 360.42 C 552.12 360.42, 550.55 360.23, 547.88 359.30 C 545.21 358.37, 543.80 357.53, 541.45 355.77 C 539.10 354.01, 538.06 352.65, 536.12 350.50 C 534.19 348.35, 533.61 346.98, 531.77 345.02 C 529.94 343.07, 528.99 342.08, 526.93 340.71 C 524.86 339.34, 523.79 338.78, 521.44 338.17 C 519.09 337.55, 517.99 337.40, 515.17 337.66 C 512.35 337.91, 511.06 338.52, 507.34 339.44 C 503.61 340.37, 501.62 341.00, 496.55 342.28 C 491.47 343.57, 488.50 344.21, 481.98 345.85 C 475.45 347.48, 471.66 348.32, 463.92 350.47 C 456.18 352.62, 451.71 353.84, 443.28 356.60 C 434.84 359.36, 430.02 360.98, 421.72 364.28 C 413.43 367.58, 408.93 369.50, 401.79 373.11 C 394.66 376.72, 391.12 378.73, 386.05 382.33 C 380.97 385.94, 378.50 387.58, 376.42 391.12 C 374.35 394.67, 374.20 397.30, 375.67 400.08 C 377.15 402.85, 379.38 403.93, 383.81 405.00 C 388.24 406.07, 391.26 405.81, 397.82 405.41 C 404.38 405.02, 408.47 404.47, 416.62 403.02 C 424.78 401.57, 429.69 400.53, 438.62 398.17 C 447.55 395.81, 452.68 394.32, 461.28 391.21 C 469.88 388.10, 474.44 386.24, 481.61 382.61 C 488.79 378.98, 492.24 377.11, 497.16 373.06 C 502.08 369.01, 504.21 366.88, 506.20 362.36 C 508.19 357.84, 508.34 355.13, 507.10 350.45 C 505.86 345.78, 504.10 343.50, 499.99 338.98 C 495.89 334.46, 492.86 332.28, 486.56 327.84 C 480.27 323.40, 476.28 321.17, 468.50 316.78 C 460.72 312.39, 456.04 310.23, 447.68 305.90 C 439.32 301.57, 434.46 299.40, 426.70 295.13 C 418.94 290.87, 414.82 288.74, 408.88 284.57 C 402.95 280.39, 400.29 278.25, 397.04 274.25 C 393.79 270.25, 392.98 268.36, 392.63 264.57 C 392.28 260.77, 392.85 258.98, 395.27 255.28 C 397.70 251.57, 399.99 249.43, 404.75 246.06 C 409.52 242.70, 413.05 240.91, 419.11 238.44 C 425.17 235.97, 429.06 234.82, 435.06 233.72 C 441.06 232.63, 444.43 232.83, 449.12 232.97 C 453.81 233.11, 455.60 234.13, 458.51 234.43 C 461.43 234.74, 462.42 235.17, 463.70 234.52 C 464.99 233.87, 465.72 232.61, 464.95 231.18";

const PATH_2 = "M 617.68,337.40 C 616.95 338.40, 616.32 339.15, 616.87 341.30 C 617.41 343.45, 618.30 344.74, 620.40 348.15 C 622.50 351.55, 624.31 353.68, 627.36 358.32 C 630.40 362.96, 632.39 366.05, 635.63 371.35 C 638.87 376.65, 640.71 379.75, 643.56 384.84 C 646.41 389.93, 647.83 392.57, 649.88 396.79 C 651.92 401.02, 652.14 403.44, 653.81 405.97 C 655.47 408.50, 656.73 409.35, 658.22 409.45 C 659.70 409.55, 661.16 408.58, 661.24 406.47 C 661.33 404.35, 660.36 402.63, 658.65 398.88 C 656.94 395.12, 655.10 392.56, 652.71 387.67 C 650.31 382.78, 648.67 379.64, 646.70 374.43 C 644.72 369.22, 643.69 366.31, 642.83 361.65 C 641.96 356.98, 641.84 354.77, 642.37 351.12 C 642.90 347.47, 643.58 346.03, 645.47 343.39 C 647.36 340.75, 648.73 339.69, 651.83 337.92 C 654.93 336.16, 657.00 335.34, 660.98 334.56 C 664.96 333.78, 667.55 333.70, 671.73 334.04 C 675.91 334.38, 678.38 334.96, 681.88 336.26 C 685.37 337.57, 687.06 338.80, 689.21 340.57 C 691.36 342.34, 691.99 343.43, 692.64 345.10 C 693.29 346.78, 693.22 347.32, 692.45 348.95 C 691.68 350.58, 690.95 351.48, 688.79 353.26 C 686.63 355.04, 684.96 356.27, 681.67 357.84 C 678.37 359.42, 676.02 360.11, 672.33 361.13 C 668.64 362.15, 666.30 362.14, 663.23 362.96 C 660.16 363.79, 658.17 364.12, 656.97 365.26 C 655.77 366.39, 655.77 367.69, 657.22 368.63 C 658.67 369.56, 660.81 370.01, 664.22 369.91 C 667.62 369.82, 670.12 369.24, 674.23 368.15 C 678.34 367.06, 680.86 366.28, 684.78 364.47 C 688.69 362.66, 690.89 361.68, 693.81 359.10 C 696.72 356.53, 698.27 354.87, 699.37 351.58 C 700.47 348.30, 700.48 345.93, 699.32 342.66 C 698.16 339.39, 696.62 337.68, 693.55 335.22 C 690.48 332.75, 688.25 331.76, 683.97 330.32 C 679.70 328.88, 677.02 328.35, 672.19 328.01 C 667.35 327.67, 664.49 327.69, 659.81 328.63 C 655.13 329.57, 652.60 330.43, 648.78 332.73 C 644.96 335.02, 643.06 336.58, 640.70 340.11 C 638.35 343.64, 637.61 345.89, 637.02 350.39 C 636.44 354.88, 636.84 357.41, 637.78 362.57 C 638.72 367.74, 639.90 370.67, 641.73 376.19 C 643.56 381.71, 644.91 385.01, 646.92 390.20 C 648.93 395.38, 649.93 398.38, 651.76 402.12 C 653.60 405.87, 654.39 407.67, 656.08 408.93 C 657.77 410.18, 659.44 409.63, 660.22 408.39 C 661.01 407.16, 661.13 405.56, 660.00 402.73 C 658.87 399.90, 657.02 398.29, 654.57 394.24 C 652.11 390.19, 650.64 387.56, 647.71 382.48 C 644.78 377.40, 642.96 374.27, 639.91 368.84 C 636.86 363.41, 635.02 360.23, 632.47 355.32 C 629.92 350.42, 628.94 347.80, 627.15 344.33 C 625.36 340.86, 624.85 339.60, 623.52 337.99 C 622.20 336.38, 621.68 336.41, 620.52 336.29 C 619.35 336.17, 618.41 336.40, 617.68 337.40";

const PATH_3 = "M 714.65,327.33 C 713.82 328.36, 713.57 329.18, 713.69 331.22 C 713.82 333.25, 713.92 334.81, 715.27 337.49 C 716.62 340.18, 718.07 341.72, 720.45 344.65 C 722.83 347.59, 724.20 349.47, 727.17 352.17 C 730.13 354.88, 731.87 356.31, 735.28 358.18 C 738.69 360.06, 740.62 360.86, 744.23 361.57 C 747.84 362.27, 749.82 362.34, 753.34 361.71 C 756.85 361.08, 758.74 360.27, 761.80 358.41 C 764.86 356.55, 766.31 355.06, 768.64 352.40 C 770.97 349.74, 772.00 347.93, 773.44 345.09 C 774.88 342.25, 775.48 340.44, 775.85 338.21 C 776.22 335.97, 775.72 334.75, 775.29 333.91 C 774.86 333.08, 773.85 333.16, 773.68 334.02 C 773.51 334.88, 773.24 336.31, 774.44 338.22 C 775.64 340.13, 777.10 341.35, 779.70 343.58 C 782.31 345.82, 784.24 347.08, 787.47 349.37 C 790.71 351.67, 792.51 353.02, 795.87 355.06 C 799.23 357.09, 800.97 358.21, 804.28 359.56 C 807.59 360.91, 809.23 361.52, 812.40 361.79 C 815.57 362.06, 817.23 361.80, 820.13 360.91 C 823.02 360.02, 824.47 359.14, 826.89 357.35 C 829.32 355.56, 830.41 354.14, 832.25 351.95 C 834.09 349.77, 834.79 348.31, 836.08 346.42 C 837.38 344.53, 837.66 343.47, 838.70 342.51 C 839.75 341.54, 839.98 341.34, 841.32 341.60 C 842.67 341.86, 843.25 342.64, 845.43 343.81 C 847.62 344.97, 849.27 345.68, 852.24 347.42 C 855.20 349.17, 857.05 350.39, 860.26 352.55 C 863.46 354.71, 865.22 356.02, 868.25 358.22 C 871.29 360.42, 872.76 361.72, 875.43 363.54 C 878.10 365.37, 879.26 366.38, 881.59 367.34 C 883.93 368.30, 885.65 368.72, 887.09 368.35 C 888.53 367.98, 889.10 366.92, 888.79 365.51 C 888.47 364.09, 887.29 362.97, 885.51 361.28 C 883.73 359.59, 882.50 358.86, 879.89 357.06 C 877.28 355.25, 875.53 354.38, 872.47 352.26 C 869.41 350.14, 867.72 348.80, 864.57 346.46 C 861.42 344.12, 859.76 342.73, 856.72 340.56 C 853.67 338.39, 852.35 336.90, 849.35 335.59 C 846.35 334.29, 844.66 333.99, 841.71 334.03 C 838.77 334.07, 837.19 334.54, 834.61 335.79 C 832.03 337.04, 830.82 338.24, 828.81 340.27 C 826.79 342.29, 826.06 343.80, 824.53 345.91 C 823.01 348.02, 822.53 349.28, 821.16 350.82 C 819.79 352.36, 819.29 353.00, 817.69 353.61 C 816.09 354.22, 815.29 354.12, 813.18 353.88 C 811.07 353.63, 809.82 353.41, 807.15 352.37 C 804.48 351.34, 802.75 350.54, 799.82 348.68 C 796.90 346.82, 795.19 345.53, 792.52 343.08 C 789.86 340.64, 788.72 338.84, 786.48 336.46 C 784.24 334.08, 783.49 332.56, 781.33 331.18 C 779.18 329.81, 777.80 329.59, 775.70 329.58 C 773.60 329.56, 772.50 330.01, 770.84 331.12 C 769.18 332.23, 768.56 333.16, 767.40 335.15 C 766.24 337.13, 766.12 338.67, 765.05 341.04 C 763.98 343.42, 763.55 344.95, 762.03 347.04 C 760.50 349.14, 759.46 350.13, 757.42 351.51 C 755.37 352.89, 754.18 353.44, 751.82 353.96 C 749.47 354.47, 748.21 354.55, 745.64 354.09 C 743.06 353.63, 741.54 353.14, 738.94 351.65 C 736.34 350.16, 734.86 349.04, 732.64 346.63 C 730.41 344.22, 729.40 342.44, 727.83 339.60 C 726.25 336.76, 726.10 334.76, 724.75 332.41 C 723.40 330.06, 722.45 329.13, 721.07 327.86 C 719.70 326.59, 719.14 326.17, 717.86 326.06 C 716.58 325.95, 715.49 326.30, 714.65 327.33";

// ── Continuous True Centerline Stroke Masks (Pen Order) ──
// Lengths: Stroke 1 = 688.1px (58.3%), Stroke 2 = 264.7px (22.5%), Stroke 3 = 226.7px (19.2%)
const MASK_PATH_1 = "M 464.9 231.2 Q 464.9 231.2, 456.0 230.7 Q 447.1 230.2, 441.6 230.9 Q 436.1 231.6, 426.2 234.5 Q 416.3 237.4, 409.1 241.4 Q 401.9 245.5, 398.1 249.4 Q 394.3 253.4, 393.5 254.7 Q 392.7 255.9, 391.7 260.1 Q 390.7 264.4, 390.9 265.5 Q 391.1 266.6, 393.1 270.8 Q 395.2 274.9, 400.9 280.0 Q 406.6 285.1, 415.3 290.3 Q 423.9 295.5, 446.8 307.4 Q 469.7 319.2, 478.3 324.8 Q 486.9 330.3, 492.9 335.7 Q 498.9 341.1, 501.4 345.3 Q 504 349.4, 504.4 350.4 Q 504.8 351.3, 504.1 356.6 Q 503.5 361.9, 500.3 366.0 Q 497.1 370.2, 489.9 375.1 Q 482.6 380.1, 472.9 384.5 Q 463.1 388.8, 452.0 392.4 Q 440.9 395.9, 429.9 398.4 Q 418.9 400.9, 409.4 402.0 Q 399.9 403.1, 392.1 402.9 Q 384.3 402.6, 381.3 401.1 Q 378.2 399.7, 378.8 395.9 Q 379.4 392.2, 382.7 388.6 Q 386 385.1, 393.4 380.5 Q 400.8 375.8, 410.4 371.3 Q 420 366.7, 441.1 359.7 Q 462.1 352.7, 488.8 346.8 Q 515.5 340.8, 517.5 340.9 Q 519.5 340.9, 521.4 342.0 Q 523.2 343.2, 531.9 351.5 Q 540.5 359.9, 543.5 361.4 Q 546.4 362.8, 550.5 363.6 Q 554.5 364.3, 558.4 363.8 Q 562.3 363.2, 565.7 361.5 Q 569.1 359.8, 571.7 357.3 Q 574.3 354.7, 576.6 349.6 Q 579 344.5, 580.2 344.4 Q 581.4 344.3, 584.4 346.0 Q 587.4 347.7, 594.3 354.4 Q 601.1 361, 609.4 367.3 Q 617.7 373.5, 620.9 374.9 Q 624.1 376.2, 627.7 376.5 Q 631.3 376.9, 633.3 375.9 Q 635.4 374.8, 635.5 374.2 L 635.7 373.6";

const MASK_PATH_2 = "M 617.7 337.4 Q 617.7 337.4, 623.7 346.4 Q 629.7 355.4, 640.9 376.1 Q 652.1 396.8, 654.2 400.1 Q 656.2 403.4, 658.7 405.6 Q 661.1 407.9, 657.8 403.5 Q 654.4 399.2, 649.0 386.6 Q 643.6 374, 642.0 367.6 Q 640.3 361.3, 640.1 356.9 Q 639.9 352.4, 641.2 347.9 Q 642.5 343.3, 645.8 339.9 Q 649 336.4, 655.1 334.0 Q 661.3 331.6, 665.8 331.3 Q 670.2 331, 675.7 332.0 Q 681.2 333, 686.2 335.6 Q 691.2 338.1, 693.5 340.8 Q 695.7 343.4, 695.9 345.9 Q 696.1 348.3, 694.3 351.6 Q 692.5 355, 688.5 357.8 Q 684.6 360.6, 679.7 362.4 Q 674.8 364.2, 666.0 366.4 L 657.2 368.6";

const MASK_PATH_3 = "M 714.6 327.3 Q 714.6 327.3, 722.9 338.8 Q 731.1 350.3, 734.0 352.5 Q 736.8 354.6, 740.8 356.1 Q 744.7 357.7, 748.6 357.8 Q 752.5 357.8, 756.6 355.9 Q 760.8 354, 763.0 351.9 Q 765.2 349.9, 767.2 346.8 Q 769.2 343.6, 770.4 338.1 Q 771.5 332.7, 772.3 332.5 Q 773 332.4, 778.0 335.8 Q 782.9 339.2, 790.0 345.3 Q 797.2 351.3, 802.0 353.9 Q 806.9 356.4, 809.8 357.0 Q 812.7 357.7, 816.5 357.2 Q 820.3 356.7, 822.3 355.5 Q 824.3 354.3, 828.3 348.6 Q 832.2 342.9, 834.1 341.0 Q 836 339.2, 838.0 338.7 Q 839.9 338.2, 843.8 339.1 Q 847.8 340, 850.8 341.5 Q 853.8 343, 865.3 351.4 Q 876.8 359.9, 882.8 362.7 L 888.8 365.5";

// Precise proportional timing — total draw 1.35s across the three strokes
// (lengths 688.1px / 264.7px / 226.7px = 58.3% / 22.5% / 19.2%, so
// 0.79s / 0.30s / 0.26s), plus a 0.10s start delay. Was 2.35s total draw.
const START_DELAY = 0.10;
const DUR_1 = 0.79;
const DUR_2 = 0.30;
const DUR_3 = 0.26;
const TOTAL_DRAW = START_DELAY + DUR_1 + DUR_2 + DUR_3; // 1.45s
const SETTLE_HOLD = 0.15; // was 0.40s — total to exit: 1.60s (was 2.75s)

export default function Preloader() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();

  // Session check and test query param (?preloader=1)
  const [shouldRun] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('preloader') === '1') return true;
    const hasSeen = sessionStorage.getItem('supun_has_preloaded');
    return !hasSeen;
  });

  const [active, setActive] = useState(shouldRun);
  const [readinessMet, setReadinessMet] = useState(false);
  const [animFinished, setAnimFinished] = useState(false);
  // Timecode is written straight to the DOM (see below) — never via
  // setState, so the 24fps tick cannot re-render this component.

  // Lock scroll while visible
  useEffect(() => {
    if (!active) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [active]);

  // Main-thread safeguard: pause background media during preloader so CPU/GPU stays idle
  useEffect(() => {
    if (!active) return;

    // Pause video playback while loader is active
    const videos = document.querySelectorAll('video');
    videos.forEach((v) => {
      try {
        v.pause();
      } catch {
        // Safe fallback
      }
    });

    return () => {
      // Resume background video after loader exits
      videos.forEach((v) => {
        try {
          v.play().catch(() => {});
        } catch {
          // Safe fallback
        }
      });
    };
  }, [active]);

  // Readiness checker: fonts + hero poster only (NEVER wait for window.onload or videos).
  // Each source is raced against a short timeout, and the absolute ceiling
  // is 2.5s (was 6s) — readiness must never hold the site hostage; the
  // draw animation finishing is the main exit gate.
  useEffect(() => {
    if (!active) return;

    let isSubscribed = true;
    const timeout = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const checkReadiness = async () => {
      try {
        const fonts = document.fonts?.ready
          ? Promise.race([document.fonts.ready, timeout(1000)])
          : Promise.resolve();
        // Preload the real hero portrait (local file), not heavy video
        // and not the old picsum placeholder (external, failed offline).
        const hero = Promise.race([
          new Promise((resolve) => {
            const img = new Image();
            img.src = '/hero/supun-cutout-900.webp';
            img.onload = resolve;
            img.onerror = resolve;
          }),
          timeout(1200),
        ]);
        await Promise.all([fonts, hero]);
      } catch {
        // Graceful fallback
      }
      if (isSubscribed) setReadinessMet(true);
    };

    checkReadiness();

    // 2.5-second maximum safety ceiling (was 6s)
    const fallbackTimer = setTimeout(() => {
      if (isSubscribed) setReadinessMet(true);
    }, 2500);

    return () => {
      isSubscribed = false;
      clearTimeout(fallbackTimer);
    };
  }, [active]);

  // SMPTE Timecode Counter (24 fps) + Render Progress % — writes straight to
  // the DOM nodes via refs so the tick never triggers a React re-render.
  const timecodeRef = useRef(null);
  const progressRef = useRef(null);
  useEffect(() => {
    if (!active) return;

    let frame = 0;
    const startTime = performance.now();
    const totalMs = (START_DELAY + DUR_1 + DUR_2 + DUR_3) * 1000;
    const interval = setInterval(() => {
      frame++;
      const ff = String(frame % 24).padStart(2, '0');
      const totalSeconds = Math.floor(frame / 24);
      const ss = String(totalSeconds % 60).padStart(2, '0');
      const mm = String(Math.floor(totalSeconds / 60) % 60).padStart(2, '0');
      if (timecodeRef.current) {
        timecodeRef.current.textContent = `01:${mm}:${ss}:${ff}`;
      }
      if (progressRef.current) {
        const elapsed = performance.now() - startTime;
        const pct = reduceMotion
          ? 100
          : Math.min(100, Math.max(0, Math.round((elapsed / totalMs) * 100)));
        progressRef.current.textContent = `${pct}%`;
      }
    }, 1000 / 24);

    return () => clearInterval(interval);
  }, [active, reduceMotion]);

  // Continuous animation timeline coordinator
  useEffect(() => {
    if (!active) return;

    if (reduceMotion) {
      const t = setTimeout(() => {
        setAnimFinished(true);
      }, 300); // was 600ms — still shows the signature statically
      return () => clearTimeout(t);
    }

    // Continuous timeline: Total draw (1.45s) + short golden settle hold (0.15s) = 1.60s (was 2.75s)
    const t = setTimeout(() => {
      setAnimFinished(true);
    }, (TOTAL_DRAW + SETTLE_HOLD) * 1000);

    return () => clearTimeout(t);
  }, [active, reduceMotion]);

  // Seamless transition: exit once animation and fonts/poster readiness are both satisfied
  const isExiting = animFinished && readinessMet;

  const handleExitComplete = () => {
    sessionStorage.setItem('supun_has_preloaded', 'true');
    // Release the scroll lock exactly on exit — no lingering overflow:hidden.
    document.body.style.overflow = '';
    setActive(false);
  };

  if (!shouldRun || !active) return null;

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {!isExiting ? (
        <motion.aside
          data-portfolio-preloader="true"
          key="preloader"
          role="status"
          aria-label={t('preloader.aria_label', "Loading Supun Gunarathna's portfolio")}
          aria-live="polite"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            opacity: 0.98,
            transition: {
              duration: reduceMotion ? 0.25 : 0.45, // was 0.30 / 0.65
              ease: [0.76, 0, 0.24, 1], // Smooth cinematic curtain wipe
            },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: 'var(--page-bg, #0B0B0D)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            touchAction: 'none',
            userSelect: 'none',
            pointerEvents: 'all',
            willChange: 'transform, opacity',
          }}
        >
          {/* Subtle warm amber radial ambient (static CSS, zero GPU re-paint) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 'min(90vw, 520px)',
              height: 'min(90vw, 520px)',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212,168,67,0.07) 0%, rgba(11,11,13,0) 70%)',
              pointerEvents: 'none',
            }}
          />

          {/* Central Signature Container */}
          <div
            style={{
              position: 'relative',
              width: 'clamp(240px, 72vw, 420px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              viewBox="371.696 223.729 520.176 188.908"
              preserveAspectRatio="xMidYMid meet"
              style={{
                width: '100%',
                height: 'auto',
                overflow: 'visible',
              }}
            >
              <defs>
                {/* Clean, continuous pen centerline reveal mask (No heavy filters or blurs) */}
                <mask id="sig-pen-reveal-mask">
                  {reduceMotion ? (
                    <rect x="360" y="210" width="540" height="210" fill="#ffffff" />
                  ) : (
                    <>
                      {/* Black base */}
                      <rect x="360" y="210" width="540" height="210" fill="#000000" />

                      {/* Stroke 1: S & body flourish (Starts 0.10s, duration 0.79s) */}
                      <motion.path
                        d={MASK_PATH_1}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth={32}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength={1}
                        initial={{ strokeDashoffset: 1, strokeDasharray: '1 1' }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{
                          delay: START_DELAY,
                          duration: DUR_1,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                      />

                      {/* Stroke 2: Middle connective flourish (Starts exactly at 0.89s, duration 0.30s, zero gap) */}
                      <motion.path
                        d={MASK_PATH_2}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth={28}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength={1}
                        initial={{ strokeDashoffset: 1, strokeDasharray: '1 1' }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{
                          delay: START_DELAY + DUR_1,
                          duration: DUR_2,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                      />

                      {/* Stroke 3: Terminal flourish (Starts exactly at 1.19s, duration 0.26s, zero gap) */}
                      <motion.path
                        d={MASK_PATH_3}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth={26}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength={1}
                        initial={{ strokeDashoffset: 1, strokeDasharray: '1 1' }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{
                          delay: START_DELAY + DUR_1 + DUR_2,
                          duration: DUR_3,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                      />
                    </>
                  )}
                </mask>
              </defs>

              {/* Master signature in Cinema Amber Gold revealed organically along the pen stroke route */}
              <g mask="url(#sig-pen-reveal-mask)">
                <path d={PATH_1} fill="var(--amber, #D4A843)" />
                <path d={PATH_2} fill="var(--amber, #D4A843)" />
                <path d={PATH_3} fill="var(--amber, #D4A843)" />
              </g>
            </svg>
          </div>

          {/* NLE Timeline Render Progress Bar */}
          <div
            aria-hidden="true"
            style={{
              position: 'relative',
              width: 'clamp(220px, 60vw, 340px)',
              marginTop: '1.5rem',
            }}
          >
            {/* Meta row: render label + live percentage */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.55rem',
                fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
                fontSize: '0.625rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--smoke, #A09FA8)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: 'var(--amber, #D4A843)',
                    boxShadow: '0 0 6px var(--amber, #D4A843)',
                  }}
                />
                RENDERING SEQUENCE
              </span>
              <span
                ref={progressRef}
                style={{ color: 'var(--amber-text, #D4A843)', fontWeight: 600 }}
              >
                {reduceMotion ? '100%' : '0%'}
              </span>
            </div>

            {/* Timeline clip track */}
            <div
              style={{
                position: 'relative',
                height: 16,
                borderRadius: 3,
                background: 'var(--surface, #111114)',
                border: '1px solid var(--border-2, rgba(255,255,255,0.12))',
                overflow: 'visible',
              }}
            >
              {/* Frame tick ruler */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'repeating-linear-gradient(90deg, var(--border-2, rgba(255,255,255,0.14)) 0 1px, transparent 1px 12px)',
                  maskImage: 'linear-gradient(to bottom, black 0%, transparent 55%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 55%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Rendered clip fill */}
              <motion.div
                initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: reduceMotion ? 0 : START_DELAY,
                  duration: reduceMotion ? 0 : DUR_1 + DUR_2 + DUR_3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: 'absolute',
                  inset: 2,
                  borderRadius: 2,
                  transformOrigin: 'left center',
                  background:
                    'linear-gradient(90deg, rgba(212,168,67,0.22) 0%, rgba(212,168,67,0.62) 100%)',
                }}
              />

              {/* Playhead needle + cap */}
              <motion.div
                initial={reduceMotion ? { left: '100%' } : { left: '0%' }}
                animate={{ left: '100%' }}
                transition={{
                  delay: reduceMotion ? 0 : START_DELAY,
                  duration: reduceMotion ? 0 : DUR_1 + DUR_2 + DUR_3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: 'absolute',
                  top: -5,
                  bottom: -3,
                  width: 2,
                  marginLeft: -1,
                  background: 'var(--amber, #D4A843)',
                  boxShadow: '0 0 8px rgba(212,168,67,0.65)',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: -2,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 8,
                    height: 6,
                    background: 'var(--amber, #D4A843)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                />
              </motion.div>
            </div>
          </div>

          {/* Discreet SMPTE timecode in bottom corner */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: 'clamp(1.25rem, 4vh, 2.5rem)',
              right: 'clamp(1.25rem, 4vw, 3rem)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
              fontSize: '0.6875rem',
              letterSpacing: '0.12em',
              color: 'var(--fog, #5A5963)',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--amber, #D4A843)',
                boxShadow: '0 0 6px var(--amber, #D4A843)',
                opacity: 0.85,
              }}
            />
            <span ref={timecodeRef} style={{ color: 'var(--smoke, #A09FA8)', fontWeight: 500 }}>
              01:00:00:00
            </span>
            <span style={{ opacity: 0.45 }}>·</span>
            <span style={{ opacity: 0.65 }}>24 FPS</span>
          </div>

          {/* Watermark in top-left */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 'clamp(1.25rem, 4vh, 2.5rem)',
              left: 'clamp(1.25rem, 4vw, 3rem)',
              fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
              fontSize: '0.6875rem',
              letterSpacing: '0.14em',
              color: 'var(--fog, #5A5963)',
              textTransform: 'uppercase',
              opacity: 0.6,
            }}
          >
            EDIT BAY / TIMELINE
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
