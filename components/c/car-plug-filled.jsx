import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nheivtu0l.css';
import '../../css/v/v_nwa2baj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nheivtu0l"/><path clip-rule="evenodd" class="v_nwa2baj"/>`,
		"fallback": "lucide-extended:car-plug-filled",
	});
}

export default Component;
