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
		"content": `<style>.b-0a023uc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m34.385 37.842l-6.677-2.999l-3.443 6.46l-3.639-6.351l-6.582 3.203l.789-7.278L7.625 29.6l4.916-5.424l-5.08-5.27l7.165-1.5l-1.012-7.249l6.677 3l3.443-6.46l3.639 6.35l6.582-3.203l-.789 7.278l7.208 1.278l-4.916 5.424l5.08 5.27l-7.165 1.498zM19.066 19.11l3.105 11.591");
}

.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.o4527sbtn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.968 29.149l-7.349-4.243l4.243-7.348");
}
</style><circle class="cpk0fnbgt"/><path class="b-0a023uc"/><path class="o4527sbtn"/>`,
		"fallback": "arcticons:komga",
	});
}

export default Component;
