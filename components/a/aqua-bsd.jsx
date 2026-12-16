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
		"content": `<style>.yn_m9lbkt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.536 34.099a1287 1287 0 0 0-3.728-6.445l-.326-.545l5.672.07l.897 1.56c.494.858.926 1.56.961 1.562s.468-.702.963-1.561l.898-1.562l5.63-.069l-3.714 6.445C25.747 37.1 24.044 40 24.006 40s-1.6-2.655-3.47-5.9M35.11 15.987l-2.82.034l.825-1.413c.454-.777.825-1.467.825-1.533c0-.074-3.822-.12-9.994-.12h-9.993l1.756 3.062h-2.792c-2.756 0-2.793-.004-2.974-.287c-.584-.921-4.409-7.665-4.37-7.704c.027-.026 8.339-.033 18.473-.015l18.424.032l-4.547 7.91l-2.82.034M5.498 25.072l3.042-6.996l3.028 6.993M21.8 21.447c0 1.89-1.53 3.422-3.415 3.422s-3.415-1.532-3.415-3.422s1.529-3.421 3.415-3.421s3.414 1.532 3.414 3.421m-3.414 3.422h3.59m9.297-2.079c0 .959-.776 1.736-1.732 1.736s-1.731-.777-1.731-1.735m3.463-.001v-4.887m-3.543 0l.08 4.888m8.623 2.299l3.042-6.995l3.028 6.993");
}
</style><path class="yn_m9lbkt"/>`,
		"fallback": "arcticons:aqua-bsd",
	});
}

export default Component;
