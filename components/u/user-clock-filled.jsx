import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mscisxwkl.css';
import '../../css/e/embmtob4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="mscisxwkl"/><path class="embmtob4e"/>`,
		"fallback": "lucide-extended:user-clock-filled",
	});
}

export default Component;
