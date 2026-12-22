import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fudmh1otq.css';
import '../../css/r/rk_f9lnsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fudmh1otq"/><path class="rk_f9lnsv"/>`,
		"fallback": "lucide-extended:folder-output-filled",
	});
}

export default Component;
