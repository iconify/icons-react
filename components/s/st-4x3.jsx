import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gb47v90gv.css';
import '../../css/f/fn4gezbzz.css';
import '../../css/g/ghzoiwbke.css';
import '../../css/h/hul4vv21f.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gb47v90gv"/><path class="fn4gezbzz"/><path class="ghzoiwbke"/><path class="hul4vv21f"/>`,
		"fallback": "flag:st-4x3",
	});
}

export default Component;
