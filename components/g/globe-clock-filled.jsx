import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fmej8cbue.css';
import '../../css/d/dm5hz-bhu.css';
import '../../css/s/sorjy7kbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fmej8cbue"/><path clip-rule="evenodd" class="dm5hz-bhu"/><path class="sorjy7kbs"/>`,
		"fallback": "lucide-extended:globe-clock-filled",
	});
}

export default Component;
