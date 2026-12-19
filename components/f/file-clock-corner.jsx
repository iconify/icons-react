import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzs4emb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzs4emb0l"/>`,
		"fallback": "qingicon:file-clock-corner",
	});
}

export default Component;
