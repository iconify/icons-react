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
		"content": `<style>.t29r8bd1v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m26.056 32.299l-1.41.588l-.903-1.396l-1.102 1.212l-1.322-.073l-1.028-1.139l-2.203 2.13h-1.139l-2.24 2.424l-2.46-1.101l-2.277.771l-.955 1.799l-2.24-2.24L4.5 34.98l1.175-2.938l.294-1.836l2.277-2.387l1.946-2.056l4.407-2.461l1.102-2.901l3.488-2.093l3.122 1.506l2.57 3.966l-2.276.257l-1.947 1.983l-.036 1.469l1.468.422l3.599-1.157z");
}

.zbtzebpkb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.342 18.822l1.028 2.24l2.461 1.175l2.497-3.415l7.895-1.616L43.5 13.02l-1.432.367l-2.057 1.763l-2.24-.037l.955-1.396l.073-1.468l-4.59 3.635l-3.782.404l-2.13.808zm-1.065-4.554l.22-1.726h5.692l2.828-.624l2.828-3.011l-.918-.624l-2.755 1.579l-2.111.55l-1.304-.147l1.304-1.799V6.924l-3.324 2.607l-4.774 1.065l-1.615 1.653l-1.176 2.57m-4.358 12.963l-1.322 1.739m-4.651 1.469L8.27 33.438l-.979-.612l.734-3.085l.637 1.273zm14.04-7.21l.808 2.974m.367 5.545l-.771 2.339l-3.011 1.909l-2.399 1.518l-2.179-4.444");
}

.zjpckt45p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m16.635 19.841l.351-2.268l4.186-2.754h2.461l2.644-.551l8.262-.551l1.806.476M16.19 34.443l1.898 4.724l2.827 1.909l6.574-2.534l9.878-5.875l2.02-9.108l-.992-2.387l3.416-1.331l-1.364-2.476");
}
</style><path class="t29r8bd1v"/><path class="zjpckt45p"/><path class="zbtzebpkb"/>`,
		"fallback": "arcticons:slay-the-spire-2",
	});
}

export default Component;
