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
		"content": `<style>.hi1eiob-o {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.211 16.835c2.187-.005 4.005-1.93 4.702-3.743c.704-1.831 1.067-3.565 1.587-5.628l-26.6.008c-2.067.001-3.782 1.372-4.42 3.314c-.768 2.33-1.34 4.624-1.95 7.139c1.675-.75 2.937-1.04 4.587-1.043zm-4.42 11.73c2.272-.01 3.936-2.138 4.746-3.905c.807-1.76 1.157-3.501 1.557-5.387l-25.865.021c-1.722.002-3.182 1.496-3.727 3.034c-.868 2.45-1.479 4.822-2.161 7.483c1.772-.878 3.177-1.162 4.963-1.168zM16.045 40.45c2.213-.017 3.956-1.7 4.751-3.52c.837-1.916 1.244-3.76 1.775-5.901l-11.859.02c-4.523.007-5.076 5.22-6.212 9.487z");
}

.xwpiaabmw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m37.211 16.835l-22.094.047c-1.65.004-2.912.293-4.587 1.043c.61-2.515 1.182-4.809 1.95-7.14c.638-1.94 2.353-3.312 4.42-3.313l26.6-.008c-.52 2.063-.883 3.797-1.587 5.628c-.697 1.813-2.515 3.739-4.702 3.743m-4.42 11.729l-20.487.078c-1.786.007-3.19.291-4.963 1.169c.682-2.661 1.293-5.034 2.161-7.483c.545-1.538 2.005-3.032 3.727-3.034l25.865-.02c-.4 1.885-.75 3.625-1.557 5.386c-.81 1.767-2.474 3.896-4.746 3.904M16.045 40.45L4.5 40.536c1.136-4.267 1.689-9.48 6.212-9.488l11.859-.02c-.53 2.142-.938 3.986-1.775 5.901c-.795 1.82-2.538 3.504-4.751 3.52");
}
</style><path class="hi1eiob-o"/><path class="xwpiaabmw"/>`,
		"fallback": "arcticons:frontier",
	});
}

export default Component;
