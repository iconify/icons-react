import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hch53ib7w.css';
import '../../css/s/simhxwbdd.css';
import '../../css/l/l_fae7rzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="hch53ib7w"/><path class="simhxwbdd"/><path class="l_fae7rzf"/>`,
		"fallback": "lucide-extended:file-clock-filled",
	});
}

export default Component;
