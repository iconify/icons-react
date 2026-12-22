import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lv2v9yoxf.css';
import '../../css/a/aerxhgbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="lv2v9yoxf"/><path class="aerxhgbpi"/>`,
		"fallback": "lucide-extended:folder-box-filled",
	});
}

export default Component;
