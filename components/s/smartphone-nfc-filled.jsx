import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxs96hbcc.css';
import '../../css/s/sl5xifo8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxs96hbcc"/><path class="sl5xifo8v"/>`,
		"fallback": "lucide-extended:smartphone-nfc-filled",
	});
}

export default Component;
