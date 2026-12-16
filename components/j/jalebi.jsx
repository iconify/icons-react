import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kgbuqxk-g.css';
import '../../css/f/fkbkhxb3c.css';
import '../../css/j/j88xo2b1c.css';
import '../../css/u/u28uzpb4f.css';
import '../../css/k/kj5copehe.css';
import '../../css/b/b-c69mbmx.css';
import '../../css/s/spotendje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kgbuqxk-g wm-shadow"/><path class="fkbkhxb3c"/><path class="j88xo2b1c"/><path class="u28uzpb4f"/><path class="kj5copehe"/><path class="b-c69mbmx"/><path class="spotendje wm-shine"/></g>`,
		"fallback": "withicons-luxe:jalebi",
	});
}

export default Component;
