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
		"content": `<style>.das4z4f7g {
  d: path("M127.72 25.57h68.39c11.07 0 20.04 9.27 20.04 20.71v80.41c0 11.44-8.97 20.72-20.04 20.72H98.24z");
}

.ft5dv1b6b {
  fill: none;
}

.obg7u3o0l {
  fill: var(--svg-color--121212, #121212);
}

.upbllc2ts {
  d: path("M109.96 48.65H54.87C43.89 48.65 35 57.93 35 69.36v80.42c0 11.44 8.9 20.7 19.87 20.7h67.8l2.72-11.33H83.45z");
}
</style><g transform="translate(.2)scale(.99107)" class="ft5dv1b6b"><g filter="url(#SVGGoakmeTM)" transform="translate(-.6 2.52)scale(.13111)" class="obg7u3o0l"><path class="das4z4f7g"/><path class="upbllc2ts"/></g><defs><filter id="SVGGoakmeTM" width="213.57" height="178.91" x="19.78" y="13.4" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dy="3.04"/><feGaussianBlur stdDeviation="7.61"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0"/><feBlend in2="BackgroundImageFix" result="effect1_dropShadow_8_35"/><feBlend in="SourceGraphic" in2="effect1_dropShadow_8_35" result="shape"/></filter></defs></g>`,
		"fallback": "vscode-icons:file-type-light-warp",
	});
}

export default Component;
