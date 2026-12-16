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
		"content": `<style>.a1mgwqbvm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.628 28.33c1.635-2.857 3.804-3.745 9.487-6.785c5.844-3.127 2.517-10.978 9.62-12.762c.266-.53.54-.947.815-1.35c-7.566.039-8.466 8.673-14.628 7.649q2.481 2.37 6.567-.558c-4.378 7.772-10.515 3.741-11.86 13.806");
}

.hkfnc0bpc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M43.5 36.054c-6.464-.763-12.363-1.964-17.998 4.092c.529 1.46.134 1.246-1.504 1.246M4.5 36.054c6.464-.763 12.363-1.964 17.998 4.092c-.529 1.46-.134 1.246 1.504 1.246M11.74 29.449c1.635-2.857 3.804-3.745 9.486-6.785c5.844-3.127 2.517-10.978 9.621-12.762c0 0 .027-1.96 2.87-3.305c-.372 1.39-.804 2.74-.804 2.74c.89 1.206 2.313 1.756 2.327 4.044l1.522 3.85l-.979 1.826c-2.024.133-1.73-.613-1.978-1.152c-.848-2.692-2.387-.495-3.16-4.25c-2.83 6.257 3.01 5.375 4.15 16.06");
}

.q_iphz1ii {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.664 34.074C27.314 32.744 24 38.877 24 38.877s-.25-8.085 13.862-9.642l4.002 1.856z");
}

.v2spbw94d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.336 34.074C20.686 32.744 24 38.877 24 38.877s.25-8.085-13.862-9.642l-4.002 1.856z");
}
</style><path class="v2spbw94d"/><path class="q_iphz1ii"/><path class="hkfnc0bpc"/><path class="a1mgwqbvm"/>`,
		"fallback": "arcticons:rocinante",
	});
}

export default Component;
