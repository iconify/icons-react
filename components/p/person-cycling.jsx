import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pq9e7xbdf.css';
import '../../css/p/plr40ubsn.css';
import '../../css/l/l005-rw7v.css';
import '../../css/d/d-e424q9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pq9e7xbdf"/><circle class="plr40ubsn"/><circle class="l005-rw7v"/><circle class="d-e424q9g"/></g>`,
		"fallback": "lucide:person-cycling",
	});
}

export default Component;
