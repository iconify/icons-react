import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ehsgnwsct.css';
import '../../css/y/y23_cvtif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ehsgnwsct"/><path class="y23_cvtif"/>`,
		"fallback": "lucide-extended:folder-input-filled",
	});
}

export default Component;
