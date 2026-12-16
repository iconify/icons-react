import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bsv1_z6zu.css';
import '../../css/r/rzbiatjtg.css';
import '../../css/q/qm-9hsbyn.css';
import '../../css/i/izk9tib0p.css';
import '../../css/p/phru3btje.css';
import '../../css/p/pqq3yv-uk.css';
import '../../css/u/upqpw1byq.css';
import '../../css/t/t5sof7bwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bsv1_z6zu wm-shadow"/><path class="rzbiatjtg wm-k"/><path class="qm-9hsbyn wm-k"/><path class="izk9tib0p wm-k"/><path class="phru3btje wm-k"/><path class="pqq3yv-uk wm-shine"/><path class="upqpw1byq wm-k"/><path class="t5sof7bwu wm-k"/>`,
		"fallback": "withicons-pastel:person-dancing",
	});
}

export default Component;
