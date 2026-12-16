import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ud_cs_a8n.css';
import '../../css/a/a0hxx597d.css';
import '../../css/g/gn2jh629p.css';
import '../../css/t/tbayy9b9e.css';
import '../../css/o/odfa75boe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ud_cs_a8n wm-a"/><path class="a0hxx597d wm-k"/><path class="gn2jh629p wm-k"/><path class="tbayy9b9e wm-a"/><path class="odfa75boe wm-k"/></g>`,
		"fallback": "withicons:squirrel-duo",
	});
}

export default Component;
