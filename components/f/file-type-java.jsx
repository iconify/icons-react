import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.d8r9fhbmx {
  fill: var(--svg-color--5382a1, #5382a1);
  d: path("M13.57 29.76c4.99.32 12.65-.18 12.83-2.54c0 0-.35.89-4.12 1.6a41 41 0 0 1-12.62.2s.64.53 3.91.74");
}

.lzw2mfbrh {
  fill: var(--svg-color--e76f00, #e76f00);
  d: path("M17.48 15.4a2.03 2.03 0 0 1-.35 2.91s3.39-1.75 1.83-3.94c-1.46-2.04-2.57-3.06 3.47-6.56c0 0-9.48 2.37-4.95 7.58");
}

.qck7lbc2t {
  fill: var(--svg-color--5382a1, #5382a1);
  d: path("M24.64 25.81s.79.65-.86 1.14c-3.13.95-13.02 1.24-15.77.04c-.99-.43.87-1.02 1.45-1.15a4 4 0 0 1 .95-.1c-1.1-.78-7.1 1.51-3.04 2.17c11.05 1.8 20.14-.8 17.27-2.1M13.06 17.4s-5.03 1.2-1.78 1.63a38 38 0 0 0 6.66-.08a52 52 0 0 0 4.17-.55a9 9 0 0 0-1.26.68c-5.11 1.35-14.99.72-12.15-.66a9.5 9.5 0 0 1 4.36-1.03m9.03 5.05c5.2-2.7 2.8-5.3 1.12-4.94a4 4 0 0 0-.6.16a1 1 0 0 1 .45-.35c3.32-1.16 5.87 3.44-1.07 5.27z");
}

.yehrdew_r {
  fill: var(--svg-color--e76f00, #e76f00);
  d: path("M18.96 2.16s2.87 2.87-2.73 7.3c-4.5 3.55-1.03 5.57 0 7.89c-2.62-2.37-4.55-4.45-3.26-6.4c1.9-2.84 7.15-4.22 6-8.8");
}

.zou7v4yrs {
  fill: var(--svg-color--5382a1, #5382a1);
  d: path("M12.56 23.57s-1.06.61.75.82a16 16 0 0 0 5.74-.24a10 10 0 0 0 1.52.74c-5.42 2.33-12.27-.13-8.01-1.32m-.67-3.03s-1.19.87.63 1.06a22 22 0 0 0 7.4-.35a3 3 0 0 0 1.13.69c-6.55 1.92-13.85.15-9.16-1.4");
}
</style><path class="zou7v4yrs"/><path class="lzw2mfbrh"/><path class="qck7lbc2t"/><path class="yehrdew_r"/><path class="d8r9fhbmx"/>`,
		"fallback": "vscode-icons:file-type-java",
	});
}

export default Component;
