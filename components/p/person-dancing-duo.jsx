import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jbbykrbof.css';
import '../../css/v/vv2v32hsj.css';
import '../../css/a/ajzdygm-k.css';
import '../../css/t/t0wfmvbnz.css';
import '../../css/f/fr3jjz8ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="jbbykrbof wm-k"/><path class="vv2v32hsj wm-k"/><path class="ajzdygm-k wm-deco"/><circle class="t0wfmvbnz wm-k"/><path class="fr3jjz8ev wm-k"/></g>`,
		"fallback": "withicons:person-dancing-duo",
	});
}

export default Component;
