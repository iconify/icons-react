import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.zost2tbof {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15 5L15 8M11.4362 11.4362C11.4779 11.6174 11.5 11.8061 11.5 12C11.5 13.3807 10.3807 14.5 9 14.5C7.6193 14.5 6.5 13.3807 6.5 12C6.5 10.6193 7.6193 9.5 9 9.5C9.1939 9.5 9.3826 9.5221 9.5638 9.5638M9.6569 5L22 5L22 9L15.9826 11.5072M15.2181 15.2181C14.0529 17.4649 11.7057 19 9 19C5.134 19 2 15.866 2 12C2 9.2943 3.5351 6.9471 5.7819 5.7819M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="zost2tbof"/>`,
		"fallback": "keyline-icons:whistle-off-sharp",
	});
}

export default Component;
