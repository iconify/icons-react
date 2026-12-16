import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a9ird1cmy {
  cx: 17.241px;
  cy: 26.986px;
  r: 0.696px;
  fill: currentColor;
}

.c8brbvbsv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.628 25.866c.657.05 1.346-.21 1.89-.713c.823-.763 1.165-1.936.847-2.904l-2.227.78l-.51-2.135c-.585.382-1.518 1.389-1.72 2.067c-.265.898-.068 1.807.515 2.373m-.001 0l1.206.532M25.06 27.57c1.464.667 2.812.257 3.965-1.97m-15.572 7.772l.965-.906m-.483.453c-1.373-1.384-1.862-4.043-1.28-5.5m-1.285 2.119l1.463.593");
}

.m7fiukgav {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.134 28.385c-.901 2.178 1.641 4.134 1.651 4.167c-.447-1.314-.92-2.375-.05-3.293m18.833-1.069c.901 2.178-1.55 4.186-1.561 4.219c.448-1.314.921-2.375.05-3.293");
}

.pswvrsvia {
  cx: 21.638px;
  cy: 26.986px;
  r: 0.696px;
  fill: currentColor;
}

.wiq-t-b9w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.683 19.947c-.37 0-1.848.742-2.85 1.14c.2-3.025.129-3.018-2.382-1.512c-.67-2.9-.749-2.891-2.664-.784c-.72-1.322-1.1-1.984-1.456-1.989c-.35-.003-.686.63-1.31 1.873c-1.89-2.079-1.988-2.104-2.639.71l-.09.039c-2.382-1.427-2.505-1.438-2.324 1.351l-.173.13c-2.44-.966-2.545-.905-1.928 1.773q-.044.046-.086.094c-2.487-.672-2.556-.571-1.629 2.052l-.119.173c-2.802-.3-2.86-.245-1.435 2.366l-.021.039c-1.148.548-1.528 1.217-2.072 2.115c-.043 1.781 1.863 3.316 4.604 5.06c-.941-1.745-2.414-2.63-2.696-4.794c.413-.779 1.117-1.048 1.721-1.398q1.11.648 2.236 1.153m1.463.592c5.478 1.982 11.153 1.402 16.818-1.893c.606.353 1.314.62 1.73 1.403c-.283 2.164-1.756 3.049-2.698 4.794c3.239-.868 4.597-4.052 4.555-5.833m-12.756.323s-.99.78-2.158-.046m-4.871 4.494c-.382.767-.232 1.749.385 2.526c.699.877 1.842 1.307 2.832 1.063l-.955-2.306l2.464.197c-.08-1.027-.84-1.992-1.883-2.389c-.64-.242-1.317-.241-1.878.003M29.14 20.385l-2.444-4.32l9.065-5.094l6.735 12.006l-9.066 5.094");
}

.xekfviv4j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m31.471 25.541l1.767 3.06m-3.565-11.216l5.363-3.096m-.238 10.047l3.299-1.904M32.06 20.17l.874-.818l-.04-1.196l1.196.04l.818-.875l.817.875l1.197-.04l-.04 1.196l.874.818m-5.696 0c2.227 1.13 4.103 1.052 5.696 0");
}
</style><path class="m7fiukgav"/><path class="wiq-t-b9w"/><path class="c8brbvbsv"/><circle class="a9ird1cmy"/><circle class="pswvrsvia"/><path class="xekfviv4j"/>`,
		"fallback": "arcticons:kanidm",
	});
}

export default Component;
