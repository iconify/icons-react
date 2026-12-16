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
		"content": `<style>.a80tb7x6p {
  d: path("M24.963 4.592c-8.464 4.094-19.097 25.33-10.236 34.65c8.189 10.235 26.094.397 20.9-12.375c-6.57-11-10.695-11.581-10.664-22.275");
}

.f3og-qbnu {
  d: path("M22.61 5.753c-6.814 4.858-8.617 22.916-7.364 28.783c2.506 14.697 22.978 8.647 21.267-5.042c-1.834-8.922-14.911-11.977-13.903-23.741");
}

.sqz5hkbcr {
  d: path("M24.963 4.5C16.53 8.594 5.866 29.77 14.757 39.12c3.27 3.788 8.556 5.04 11.52 2.78c8.066-5.745 2.26-16.225 3.177-23.986c-3.36-3.117-4.552-10.022-4.491-13.414");
}

.y9tr6bcfx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.yy4sz6b0k {
  d: path("M16.927 15.561c-.886 6.478 10.725 23.803 17.814 21.694c-5.409 10.878-17.386-6.477-19.556-12.741c.458-3.361.672-5.011 1.742-8.953");
}
</style><g class="y9tr6bcfx"><path class="a80tb7x6p"/><path class="sqz5hkbcr"/><path class="f3og-qbnu"/><path class="yy4sz6b0k"/></g>`,
		"fallback": "arcticons:elixir",
	});
}

export default Component;
