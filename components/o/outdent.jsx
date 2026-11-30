import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bhft65rrh.css';
import '../../css/a/avp4t94gz.css';
import '../../css/n/nq8up6b6v.css';
import '../../css/r/rgspmqbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bhft65rrh"/><path class="avp4t94gz"/><path class="nq8up6b6v"/><path class="rgspmqbbc"/></g>`,
		"fallback": "kineticons:outdent",
	});
}

export default Component;
