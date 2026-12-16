import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g9ymsib5c.css';
import '../../css/a/a0ocykp5c.css';
import '../../css/a/aqlhghbql.css';
import '../../css/s/sfl9suo5n.css';
import '../../css/m/m4gqnvbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="g9ymsib5c"/><path class="a0ocykp5c wm-shine"/><path class="aqlhghbql wm-k"/><path class="sfl9suo5n wm-a"/><path class="m4gqnvbgu wm-deco"/></g>`,
		"fallback": "withicons-kawaii:mushroom",
	});
}

export default Component;
