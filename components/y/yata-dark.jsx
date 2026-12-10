import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/laanjer_j.css';
import '../../css/z/z_elfabki.css';
import '../../css/y/y88dd2h5d.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="laanjer_j"/><path class="z_elfabki"/><path class="y88dd2h5d"/>`,
		"fallback": "selfhst:yata-dark",
	});
}

export default Component;
