import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/f3q1swbhi.css';
import '../../css/d/dk_dnqbsx.css';
import '../../css/t/tdq4z6bqp.css';
import '../../css/b/bywokyilp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="f3q1swbhi"/><path class="dk_dnqbsx wm-shine"/><path class="tdq4z6bqp wm-k"/><path class="bywokyilp wm-a"/></g>`,
		"fallback": "withicons-kawaii:sparkles",
	});
}

export default Component;
