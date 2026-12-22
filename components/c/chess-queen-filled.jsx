import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p0vlxdb4b.css';
import '../../css/c/co2zcgbzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p0vlxdb4b"/><path clip-rule="evenodd" class="co2zcgbzq"/>`,
		"fallback": "lucide-extended:chess-queen-filled",
	});
}

export default Component;
