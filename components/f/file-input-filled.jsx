import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hcx2h9bdz.css';
import '../../css/x/x-fnnlbcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hcx2h9bdz"/><path class="x-fnnlbcj"/>`,
		"fallback": "lucide-extended:file-input-filled",
	});
}

export default Component;
