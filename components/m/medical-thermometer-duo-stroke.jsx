import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pds0xubfw.css';
import '../../css/m/m-r802bee.css';
import '../../css/c/c6h3u_b7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pds0xubfw"/><path class="m-r802bee"/><path class="c6h3u_b7o"/>`,
		"fallback": "pikaicons:medical-thermometer-duo-stroke",
	});
}

export default Component;
