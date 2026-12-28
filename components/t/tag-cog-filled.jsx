import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/h6kbnbxtx.css';
import '../../css/o/oph7jtgge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="h6kbnbxtx"/><path class="oph7jtgge"/></g>`,
		"fallback": "lucide-extended:tag-cog-filled",
	});
}

export default Component;
