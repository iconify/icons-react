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
		"content": `<style>.gb0vgyn6m {
  fill: var(--svg-color--78bafd, #78bafd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.ghkpyn83t {
  cx: 18.28px;
  cy: 15px;
  r: 1.28px;
  fill: var(--svg-color--1c7de6, #1c7de6);
}

.i2ll7_buc {
  fill: var(--svg-color--1c7de6, #1c7de6);
  d: path("M12 18h14.54v9H12z");
}

.s509n51tz {
  fill: var(--svg-color--78bafd, #78bafd);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.uugdno5ao {
  width: 67.06px;
  height: 60.2px;
  x: 16.02px;
  y: 19.87px;
  fill: var(--svg-color--9bc6f4, #9bc6f4);
  stroke: var(--svg-color--1c7de6, #1c7de6);
  stroke-width: var(--svg-stroke-width--6-51px, 6.51px);
  rx: 5.75px;
  ry: 5.64px;
}

.vl88hbmoz {
  cx: 21.84px;
  cy: 15px;
  r: 1.28px;
  fill: var(--svg-color--1c7de6, #1c7de6);
}

.zim4on07u {
  cx: 25.28px;
  cy: 15px;
  r: 1.28px;
  fill: var(--svg-color--1c7de6, #1c7de6);
}
</style><path class="gb0vgyn6m"/><path class="s509n51tz"/><g transform="translate(-.1 -.1)"><rect transform="translate(4.77 5.64)scale(.29172)" class="uugdno5ao"/><circle class="zim4on07u"/><circle class="vl88hbmoz"/><circle class="ghkpyn83t"/><path class="i2ll7_buc"/></g>`,
		"fallback": "vscode-icons:folder-type-frontend-opened",
	});
}

export default Component;
