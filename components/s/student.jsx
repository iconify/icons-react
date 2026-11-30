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
		"content": `<style>.mounjhb7t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.3679 4.0178L11.4714 2.0711C11.8174 1.9763 12.1826 1.9763 12.5286 2.0711L19.6321 4.0178C20.1226 4.1522 20.1226 4.8478 19.6321 4.9822L12.5286 6.9289C12.1826 7.0237 11.8174 7.0237 11.4714 6.9289L4.3679 4.9822C3.8774 4.8478 3.8774 4.1522 4.3679 4.0178ZM14.526 6.3815C14.8355 6.8646 15 7.4263 15 8C15 9.6569 13.6569 11 12 11C10.3431 11 9 9.6569 9 8C9 7.4263 9.1645 6.8646 9.474 6.3815M11 15H13C16.3137 15 19 17.6863 19 21C19 21.5523 18.5523 22 18 22H6C5.44772 22 5 21.5523 5 21C5 17.6863 7.68629 15 11 15ZM4 4.5V10.5");
}
</style><path class="mounjhb7t"/>`,
		"fallback": "keyline-icons:student",
	});
}

export default Component;
