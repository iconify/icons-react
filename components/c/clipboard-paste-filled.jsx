import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d3fze5_8m.css';
import '../../css/j/jaav0sbqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="d3fze5_8m"/><path class="jaav0sbqu"/>`,
		"fallback": "lucide-extended:clipboard-paste-filled",
	});
}

export default Component;
