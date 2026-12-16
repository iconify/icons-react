import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/ex76tbcsf.css';
import '../../css/g/g7pq0mbbk.css';
import '../../css/j/jnspu50dt.css';
import '../../css/y/yyg9ifb6v.css';
import '../../css/i/irjxamx0h.css';
import '../../css/m/mgmytygdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ex76tbcsf wm-shadow"/><path class="g7pq0mbbk wm-shadow"/><path class="jnspu50dt"/><path class="yyg9ifb6v"/><path class="irjxamx0h"/><path class="mgmytygdg"/></g>`,
		"fallback": "withicons-brutal:fireplace",
	});
}

export default Component;
