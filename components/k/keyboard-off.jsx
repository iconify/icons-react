import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/npkk5food.css';
import '../../css/x/xufou-bbi.css';
import '../../css/m/mhocilbxr.css';
import '../../css/g/gybd_cucs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="npkk5food wm-k"/><path class="wm-k xufou-bbi"/><path class="mhocilbxr wm-k"/><path class="gybd_cucs wm-s"/>`,
		"fallback": "withicons-bauhaus:keyboard-off",
	});
}

export default Component;
