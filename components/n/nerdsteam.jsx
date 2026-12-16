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
		"content": `<style>.c_f214qxd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.795 16.202c-7.182-.122-9.48 2.346-9.284 5.473s1.417 9.724 8.6 10.114S23.2 23.288 22.128 19.623c-.756-2.587-2.147-3.298-9.333-3.42M9.576 22.95h6.662m-3.331 3.42v-6.834m22.298-3.334c7.182-.122 9.48 2.346 9.284 5.473s-1.417 9.724-8.6 10.114S24.8 23.288 25.872 19.623c.756-2.587 2.147-3.298 9.333-3.42");
}

.gk8wwr6ot {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.156 18.825c-.658-.619-1.4-.944-2.156-.944s-1.499.325-2.157.944");
}

.ve8a21xev {
  fill: currentColor;
  d: path("M33.025 22.95a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m2.818-2.817a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m2.818 2.817a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m-2.818 2.82a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}
</style><path class="c_f214qxd"/><path class="gk8wwr6ot"/><path class="ve8a21xev"/>`,
		"fallback": "arcticons:nerdsteam",
	});
}

export default Component;
