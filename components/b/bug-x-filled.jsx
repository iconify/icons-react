import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lhcq-xb3l.css';
import '../../css/e/eyg7d7b1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lhcq-xb3l"/><path class="eyg7d7b1m"/>`,
		"fallback": "lucide-extended:bug-x-filled",
	});
}

export default Component;
