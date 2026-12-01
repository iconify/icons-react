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
		"content": `<style>.a6ddz2bfx {
  d: path("M26.03 18.4v-3.81h-3.82v3.81H18.4v1.9h-1.9v5.73h1.9v-1.9h3.81v1.9h1.9v-5.72h-1.9v-1.9h3.81m-7.62-3.82h-3.82v3.81h3.82z");
}

.ah88p0h7n {
  fill: var(--svg-color--2c631c, #2c631c);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.fev_rk9on {
  fill: var(--svg-color--2a641c, #2a641c);
  d: path("M26.03 14.59h-3.82v.32h3.81v-.32m-3.8 3.81H18.4v.32h3.81v-.32m-3.81-3.81h-3.82v.32h3.82zm0 5.72h-1.9v.32h1.9zm5.72 0h-1.9v.32h1.9z");
}

.g7doo8b2v {
  fill: var(--svg-color--52a535, #52a535);
  d: path("M29.83 10.77H10.78v19.08h19.07z");
}

.kkqdsmbsk {
  fill: var(--svg-color--86d562, #86d562);
  d: path("M26.03 18.4h-3.82v.32h3.81v-.32m-3.8 5.72H18.4v.32h3.81v-.32m1.9 1.9h-1.9v.33h1.9zm-5.71 0h-1.9v.32h1.9zm0-7.63h-3.82v.32h3.82z");
}

.zv2d9gbnv {
  fill: var(--svg-color--2c631c, #2c631c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="zv2d9gbnv"/><path class="ah88p0h7n"/><path class="g7doo8b2v"/><path class="kkqdsmbsk"/><path class="a6ddz2bfx"/><path class="fev_rk9on"/>`,
		"fallback": "vscode-icons:folder-type-minecraft-opened",
	});
}

export default Component;
