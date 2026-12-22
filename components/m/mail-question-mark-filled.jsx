import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lups49g3r.css';
import '../../css/z/zq9e9mbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lups49g3r"/><path class="zq9e9mbye"/>`,
		"fallback": "lucide-extended:mail-question-mark-filled",
	});
}

export default Component;
