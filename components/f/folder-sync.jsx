import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/g/g7k9aw3wb.css';
import '../../css/x/xxmqjjbud.css';
import '../../css/t/tq7e0bb3t.css';
import '../../css/q/qduuesbil.css';
import '../../css/u/uolqbvbsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="g7k9aw3wb"/><path class="xxmqjjbud"/><path class="tq7e0bb3t"/><path class="qduuesbil"/><path class="uolqbvbsx"/></g>`,
		"fallback": "withicons-retro:folder-sync",
	});
}

export default Component;
