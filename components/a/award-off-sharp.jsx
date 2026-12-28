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
		"content": `<style>.d46rqybot {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.0516 3.1896L8.5594 2.9025C9.5755 2.3279 10.7494 2 12 2C15.866 2 19 5.134 19 9C19 10.2506 18.6721 11.4245 18.0975 12.4406L17.8104 12.9484M15.2181 15.2181C14.2546 15.7177 13.1603 16 12 16C8.134 16 5 12.866 5 9C5 7.8397 5.2823 6.7454 5.7819 5.7819M17.145 17.145L19 22L12 19.2077L5 22L7.8213 14.6159M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="d46rqybot"/>`,
		"fallback": "keyline-icons:award-off-sharp",
	});
}

export default Component;
