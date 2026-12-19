import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/icz10ikhc.css';
import '../../css/z/z6s9vkqnw.css';
import '../../css/b/beene2b4z.css';
import '../../css/z/z20ml-37l.css';
import '../../css/q/q7k8f7bec.css';
import '../../css/e/em_iurbyc.css';
import '../../css/w/w7dxedb4q.css';
import '../../css/i/i727ebbhe.css';
import '../../css/m/mgx5eh3rm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="icz10ikhc"/><path class="z6s9vkqnw"/><path class="beene2b4z"/><path class="z20ml-37l"/></g><path class="q7k8f7bec"/><path class="em_iurbyc"/><path class="w7dxedb4q"/><path class="i727ebbhe"/><path class="mgx5eh3rm"/></g>`,
		"fallback": "fmicon:gallery-remove-duotone",
	});
}

export default Component;
