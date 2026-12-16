import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.s-_wpfbay {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.485 31.873c.648.843 1.46 1.157 2.59 1.157h1.564a2.635 2.635 0 0 0 2.635-2.635v-.011a2.635 2.635 0 0 0-2.635-2.635h-1.725a2.64 2.64 0 0 1-2.638-2.638a2.644 2.644 0 0 1 2.644-2.644h1.555c1.13 0 1.942.314 2.59 1.158");
}

.vofgnmbmz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.782 17.474C36.274 11.803 30.599 7.846 24 7.846C15.078 7.846 7.846 15.078 7.846 24S15.078 40.154 24 40.154m14.782-17.687l-6.988 17.687m-1.366-17.687l4.181 10.563");
}
</style><path class="s-_wpfbay"/><circle class="cpk0fnbgt"/><path class="vofgnmbmz"/>`,
		"fallback": "arcticons:mysympany",
	});
}

export default Component;
