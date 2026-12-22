import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zfpe-xr-p.css';
import '../../css/j/jpq709bzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zfpe-xr-p"/><path class="jpq709bzp"/>`,
		"fallback": "lucide-extended:shield-arrow-right-enter-filled",
	});
}

export default Component;
