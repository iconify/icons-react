import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/agmuys-9a.css';
import '../../css/c/cd6e2wbjc.css';
import '../../css/h/h8es6izsa.css';
import '../../css/a/a28qy_b-w.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/o/osi1uxizq.css';
import '../../css/t/torllqb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="agmuys-9a"/><path class="cd6e2wbjc"/><path class="h8es6izsa"/><path class="a28qy_b-w"/><path class="to9rd8bqg"/><path class="osi1uxizq"/><path class="torllqb6l"/></g>`,
		"fallback": "kineticons:clipboard-edit-filled",
	});
}

export default Component;
