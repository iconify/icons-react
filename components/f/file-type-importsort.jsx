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
		"content": `<style>.amtav0o3g {
  fill: none;
  stroke: var(--svg-color--fff, #fff);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-53px, 1.53px);
}

.r_co61s2u {
  d: path("M10.95 5.43v20.63");
}

.x6crmz0ns {
  fill: var(--svg-color--2980b9, #2980b9);
  d: path("M2 2h28v28H2z");
}

.zzh0ofo-u {
  stroke-linecap: round;
  d: path("m5.63 19.94l5.32 6.12l5.31-6.12M15.54 6.2h10.61m-10.6 4.57h10.6m-10.6 4.57h10.6m-6.06 4.58h6.06m-9.1 4.57h9.1");
}
</style><path class="x6crmz0ns"/><g class="amtav0o3g"><path class="r_co61s2u"/><path class="zzh0ofo-u"/></g>`,
		"fallback": "vscode-icons:file-type-importsort",
	});
}

export default Component;
