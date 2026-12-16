import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqwg8nb_s.css';
import '../../css/z/zccakkbcq.css';
import '../../css/k/kc9joxb-w.css';

const viewBox = {"width":484.98,"height":452.5};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tqwg8nb_s"/><path class="zccakkbcq"/><path class="kc9joxb-w"/>`,
		"fallback": "thesvg-color:together-ai-dark",
	});
}

export default Component;
