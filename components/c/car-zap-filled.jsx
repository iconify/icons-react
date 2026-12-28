import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y17_43bfg.css';
import '../../css/e/e3s-pcbpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="y17_43bfg"/><path class="e3s-pcbpm"/>`,
		"fallback": "lucide-extended:car-zap-filled",
	});
}

export default Component;
