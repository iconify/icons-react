import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pdu38qfnx.css';
import '../../css/v/vxgsi3o8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pdu38qfnx"/><path class="vxgsi3o8i"/>`,
		"fallback": "pikaicons:medical-file-contrast",
	});
}

export default Component;
