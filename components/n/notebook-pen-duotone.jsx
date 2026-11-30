import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yqk-9cc3a.css';
import '../../css/f/fik-sl3gj.css';
import '../../css/l/lt6dgvb6t.css';
import '../../css/u/u4etaw-ci.css';
import '../../css/g/gy_gtip8n.css';
import '../../css/s/sntnxqbdb.css';
import '../../css/e/e54bewscq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yqk-9cc3a"/><path class="fik-sl3gj"/><path class="lt6dgvb6t"/><path class="u4etaw-ci"/><path class="gy_gtip8n"/><path class="sntnxqbdb"/><path class="e54bewscq"/><path class="fik-sl3gj"/></g>`,
		"fallback": "kineticons:notebook-pen-duotone",
	});
}

export default Component;
