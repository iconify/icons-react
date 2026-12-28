import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g1jekhbjl.css';
import '../../css/m/msm_2whpa.css';
import '../../css/t/tm7wsfg9d.css';
import '../../css/u/uj42of8nz.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g1jekhbjl"/><path class="msm_2whpa"/><path class="tm7wsfg9d"/><path class="uj42of8nz"/>`,
		"fallback": "flag:lr-1x1",
	});
}

export default Component;
