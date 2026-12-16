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
		"content": `<style>.hrljef7xf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24 42.5l-14.5-7m29 0l-14.5 7m0-17l-14.5-7m29 0l-14.5 7m14.5-7v17M24 14v28.5m-14.5-24v17M20.247 14L24 7.5l3.753 6.5zm7.506-2v11.688M12.742 12l3.753-6.5l3.753 6.5zm0 0v8.065M16.494 12v9.877M35.258 12l-3.753-6.5l-3.753 6.5zm0 0v8.065M31.506 12v9.877M22.123 10.75h3.753m-11.258-2h3.753m11.258 0h3.753M38.5 18.5l-3.242-1.565M9.5 18.5l3.242-1.565M20.247 12v11.688");
}
</style><path class="hrljef7xf"/>`,
		"fallback": "arcticons:penpot",
	});
}

export default Component;
