import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xr_kgv64v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xr_kgv64v"/>`,
		"fallback": "kineticons:langflow-logo-filled",
	});
}

export default Component;
