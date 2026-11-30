import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b_ngv4q1v {
  fill: currentColor;
  d: path("M7.37695 8.72241H2.60938C2.70862 8.58145 2.83099 8.42148 2.97656 8.23218L6.02539 4.26831C6.48519 3.67051 6.71557 3.3711 7.09277 3.1853C7.44147 3.01366 7.7905 3.00072 8.4375 2.99976L7.37695 8.72241Z");
}

.fhq41e2ix {
  fill: currentColor;
  d: path("M15.0996 8.72241H8.90234L9.96387 2.99976H14.0381L15.0996 8.72241Z");
}

.j2qon1wzj {
  fill: currentColor;
  d: path("M21.3867 10.2224C21.2779 10.3672 21.1413 10.5315 20.9766 10.7292L13.4092 19.8103C13.2862 19.9579 13.1731 20.0905 13.0703 20.2107L16.5352 10.2224H21.3867Z");
}

.jg8y2v_ed {
  fill: currentColor;
  d: path("M21.708 18.5046C22.122 18.5047 22.4579 18.8406 22.458 19.2546C22.458 19.6688 22.1221 20.0045 21.708 20.0046H17.5078C17.0936 20.0046 16.7578 19.6689 16.7578 19.2546C16.7579 18.8405 17.0937 18.5046 17.5078 18.5046H21.708Z");
}

.k-ynq95qi {
  fill: currentColor;
  d: path("M15.5635 2.99976C16.2115 3.00071 16.5611 3.01342 16.9102 3.1853C17.2872 3.3711 17.5169 3.67063 17.9766 4.26831L21.0254 8.23218C21.1711 8.42157 21.2932 8.58131 21.3926 8.72241H16.625L15.5635 2.99976Z");
}

.olsllvpsw {
  fill: currentColor;
  d: path("M12 18.7166L9.05566 10.2224H14.9473L12 18.7166Z");
}

.ua06h8bou {
  fill: currentColor;
  d: path("M10.9316 20.2107C10.8288 20.0905 10.7157 19.9579 10.5928 19.8103L3.02539 10.7292C2.86073 10.5317 2.72499 10.3671 2.61621 10.2224H7.4668L10.9316 20.2107Z");
}
</style><path class="ua06h8bou"/><path class="j2qon1wzj"/><path class="jg8y2v_ed"/><path class="olsllvpsw"/><path class="b_ngv4q1v"/><path class="fhq41e2ix"/><path class="k-ynq95qi"/>`,
		"fallback": "solar:diamond-minus-bold",
	});
}

export default Component;
