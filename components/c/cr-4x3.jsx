import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lppcq15os.css';
import '../../css/x/x1uj7nbcg.css';
import '../../css/q/q3dy1vivt.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lppcq15os"/><path class="x1uj7nbcg"/><path class="q3dy1vivt"/>`,
		"fallback": "flag:cr-4x3",
	});
}

export default Component;
