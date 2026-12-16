import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/cz6_9-k4m.css';
import '../../css/w/whbsrib2i.css';
import '../../css/x/xnrq28jdh.css';
import '../../css/n/niv566mnh.css';
import '../../css/v/vuxdt_b0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="cz6_9-k4m wm-deco"/><path class="whbsrib2i wm-deco"/><path class="wm-deco xnrq28jdh"/><path class="niv566mnh"/><path class="vuxdt_b0e"/></g>`,
		"fallback": "withicons:arrow-big-left-blueprint",
	});
}

export default Component;
