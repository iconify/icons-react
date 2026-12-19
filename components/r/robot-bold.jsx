import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/m/m8-l18b4r.css';
import '../../css/e/eby9j98xl.css';
import '../../css/z/z71xd9oeu.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cs7r966in.css';
import '../../css/b/b5bp7cb7q.css';
import '../../css/x/xkbldtb-o.css';
import '../../css/y/yv0x7k_cd.css';
import '../../css/l/lo63xfu2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGG6u0PdQH" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="m8-l18b4r"/><path class="eby9j98xl"/><path class="z71xd9oeu"/></mask><g class="ft5dv1b6b"><g mask="url(#SVGG6u0PdQH)"><path class="cs7r966in"/></g><path class="b5bp7cb7q"/><path class="xkbldtb-o"/><path class="yv0x7k_cd"/><path class="lo63xfu2o"/></g>`,
		"fallback": "fmicon:robot-bold",
	});
}

export default Component;
